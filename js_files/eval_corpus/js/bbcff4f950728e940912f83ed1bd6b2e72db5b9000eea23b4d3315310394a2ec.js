
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F2(a4, a5) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return F2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Int16Array[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        Uint8ClampedArray[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(11);
        const t10 = "name";
FuzzerInjectionPoint(12);
        t10[Int16Array] **= Uint8ClampedArray;
FuzzerInjectionPoint(13);
    } catch(e13) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f9;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);
f9();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);