
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function* f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    yield* "7";
FuzzerInjectionPoint(6);
    yield* F1;
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f9() {
FuzzerInjectionPoint(10);
        Object.defineProperty([4,-61572,9,1957989437,1073741824,128,-2], -2, { get: Array, set: f7 });
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3().next();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);