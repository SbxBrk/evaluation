
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3431;
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        function f8(a9, a10) {
FuzzerInjectionPoint(8);
            return a10;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        class C11 {

            e = f8;

        }
FuzzerInjectionPoint(13);
        ({"b":v0,"g":v0,...v7} = F1);
FuzzerInjectionPoint(14);
        ++v7;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(21);
f6();