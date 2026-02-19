
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(3);
    const v17 = v12[185];
FuzzerInjectionPoint(4);
    -v17;
FuzzerInjectionPoint(5);
    ~v17;
FuzzerInjectionPoint(6);
    return a15;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v22 = /(\w|\d(?=a){9,10}a)/m;
FuzzerInjectionPoint(9);
const v23 = /[abc+]/dvi;
FuzzerInjectionPoint(10);
f13();
FuzzerInjectionPoint(11);
f13(512, v22, BigUint64Array);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(13);
f13(BigUint64Array, BigUint64Array, v23);
FuzzerInjectionPoint(14);