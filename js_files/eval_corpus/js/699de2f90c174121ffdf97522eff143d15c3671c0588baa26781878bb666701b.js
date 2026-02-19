
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return ([0.8699753349990971,-906.1670709262488,2.220446049250313e-16,-9.57374064119958,7.020850252871551e+307,Infinity]).toLocaleString();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [268435439,9007199254740992,-12,7,52412,13,65537,-4294967295,-65535];
FuzzerInjectionPoint(5);
Object.defineProperty(v3, "toString", { writable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(6);
function F4(a6) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    let v7 = 16;
FuzzerInjectionPoint(9);
    v7--;
FuzzerInjectionPoint(10);
    Number.parseInt(a6, v7);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F4(v3);
FuzzerInjectionPoint(13);