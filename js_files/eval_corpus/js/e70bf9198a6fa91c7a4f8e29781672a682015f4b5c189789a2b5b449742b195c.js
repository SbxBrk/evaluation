
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,-391.27182338415435,1000000000000.0,-427063.0717296455,-1.0760083334438452e+308];
FuzzerInjectionPoint(2);
Object.defineProperty(v0, 5, { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(3);
const v1 = [5.0,778938.7071489687,-2.2250738585072014e-308,-1.0,955245.929095906,-1.0,-893578.2010432811];
FuzzerInjectionPoint(4);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5.includes(v0);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(v1, v0);
FuzzerInjectionPoint(9);