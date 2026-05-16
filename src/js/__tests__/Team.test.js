import Team from '../Team';

describe('Team', () => {
  let team;
  let char1;
  let char2;

  beforeEach(() => {
    team = new Team();

    char1 = { name: 'Hero1' };
    char2 = { name: 'Hero2' };
  });

  test('add должен добавлять персонажа', () => {
    team.add(char1);

    expect(team.members.has(char1)).toBe(true);
  });

  test('add должен выбрасывать ошибку при дубликате', () => {
    team.add(char1);

    expect(() => team.add(char1)).toThrow('Персонаж уже добавлен в команду');
  });

  test('addAll должен добавлять нескольких персонажей', () => {
    team.addAll(char1, char2);

    expect(team.members.has(char1)).toBe(true);
    expect(team.members.has(char2)).toBe(true);
  });

  test('addAll не должен выбрасывать ошибку при дубликатах', () => {
    team.addAll(char1, char1, char2);

    expect(team.members.size).toBe(2);
  });

  test('toArray должен возвращать массив', () => {
    team.addAll(char1, char2);

    const arr = team.toArray();

    expect(Array.isArray(arr)).toBe(true);
    expect(arr).toContain(char1);
    expect(arr).toContain(char2);
  });
});
