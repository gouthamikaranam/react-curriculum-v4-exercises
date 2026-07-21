export default function SnackList() {
  const SnackList = [
    { rank: 7, name: 'ice cream' },
    { rank: 6, name: 'an apple' },
    { rank: 5, name: 'fruit juice' },
    { rank: 4, name: 'popcorn' },
    { rank: 3, name: 'mixed nuts' },
    { rank: 2, name: 'dark chocolate coconut bar' },
    { rank: 1, name: '70% dark chocolate with almonds' },
  ];
  const SortedSnackList = SnackList.toSorted(
    (snack1, snack2) => snack1.rank - snack2.rank
  );
  return (
    <>
      <ul>
        {SortedSnackList.map((SnackList) => (
          <li key={SnackList.rank}>{SnackList.name}</li>
        ))}
      </ul>
    </>
  );
}
