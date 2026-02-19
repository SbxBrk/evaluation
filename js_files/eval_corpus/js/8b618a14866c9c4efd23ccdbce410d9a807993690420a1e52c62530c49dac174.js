
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = { a: 257, a: -163530867 };
FuzzerInjectionPoint(3);
    v3.a;
FuzzerInjectionPoint(4);
    function F5(a7) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        Object.defineProperty(a7, 14, { writable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v12 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);