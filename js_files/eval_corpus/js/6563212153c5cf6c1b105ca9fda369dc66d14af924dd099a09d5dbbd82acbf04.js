
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        let v7 = 16;
FuzzerInjectionPoint(4);
        v7--;
FuzzerInjectionPoint(5);
        class C9 {

            static [512] = v7;

        }
FuzzerInjectionPoint(8);
        return v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    f3(f1, f1, f3);
FuzzerInjectionPoint(12);
    const v13 = { a: 2455, a: -163530867 };
FuzzerInjectionPoint(13);
    const v14 = [f1,f1,f1,f1];
FuzzerInjectionPoint(14);
    function F15(a17) {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        this.d = v14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
const v22 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();