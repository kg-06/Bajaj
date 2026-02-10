function fibonacci(n) {
  let arr = [0,1];
  for (let i=2; i<=n; i++) {
    arr.push(arr[i-1] + arr[i-2]);
  }
  return arr.slice(0, n);
}


function getPrimes(arr) {
  function isPrime(num) {
    if (num<2) return false;
    for (let i=2; i*i<=num; i++) {
      if (num%i === 0) return false;
    }
    return true;
  }
  return arr.filter(isPrime);
}


function lcm(arr) {
  const gcd = (a,b) => b === 0?a : gcd(b,a%b);
  const lcmTwo = (a,b) => (a*b)/gcd(a,b);

  return arr.reduce((acc, val) => lcmTwo(acc,val));
}


function hcf(arr) {
  const gcd = (a,b) => b === 0 ? a : gcd(b,a%b);
  return arr.reduce((acc,val) => gcd(acc,val));
}

module.exports = {fibonacci, getPrimes, lcm, hcf};
