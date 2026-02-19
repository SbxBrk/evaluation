
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(198);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v5 = undefined;
FuzzerInjectionPoint(6);
[v5,f4,...BigInt64Array] = f4();
FuzzerInjectionPoint(7);
function F7(a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    delete BigInt64Array[9];
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F7();
FuzzerInjectionPoint(12);