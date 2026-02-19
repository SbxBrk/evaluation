
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F0[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(8);
const v11 = new BigInt64Array();
FuzzerInjectionPoint(9);
v11.fill(F0);
FuzzerInjectionPoint(10);