
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f3();
FuzzerInjectionPoint(4);
f3();
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    class C8 {

        constructor(a10) {
FuzzerInjectionPoint(8);
            Object.defineProperty(this, "p26", { set: C8 });
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    let v12 = 6;
FuzzerInjectionPoint(12);
    with (11) {
FuzzerInjectionPoint(13);
        v12 -= 13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(19);
f7();