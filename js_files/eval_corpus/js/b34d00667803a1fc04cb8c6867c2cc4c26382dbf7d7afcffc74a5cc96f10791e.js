
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
const v4 = Array(362119221);
FuzzerInjectionPoint(3);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(6);
        Array().concat(v4);
FuzzerInjectionPoint(7);
        v4.__proto__ = v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F5(v4, Array, F5, Int8Array);
FuzzerInjectionPoint(11);