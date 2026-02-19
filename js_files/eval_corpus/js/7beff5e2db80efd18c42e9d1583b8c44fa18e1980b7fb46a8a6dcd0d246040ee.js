
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return F3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
Int16Array[v8] = f1;
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        const v10 = new Int16Array();
FuzzerInjectionPoint(12);
        for (const v11 in v10) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const t13 = "name";
FuzzerInjectionPoint(15);
        t13[Int16Array] **= Uint8ClampedArray;
FuzzerInjectionPoint(16);
    } catch(e14) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v8;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);
f9();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(23);
f9();
FuzzerInjectionPoint(24);