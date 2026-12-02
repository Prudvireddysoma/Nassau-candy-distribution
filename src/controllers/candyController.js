exports.getCandies = (req, res) => {
  const candies = [
    { id: 1, name: 'Caramel Chew', flavor: 'Caramel', price: 1.5 },
    { id: 2, name: 'Mint Delight', flavor: 'Mint', price: 1.25 },
    { id: 3, name: 'Berry Blast', flavor: 'Berry', price: 1.75 }
  ];

  res.json({
    candies,
    count: candies.length
  });
};
