
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C6 {

        constructor(a8, a9) {
FuzzerInjectionPoint(4);
            function F10(a12, a13, a14) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                this.e = a12;
FuzzerInjectionPoint(7);
                this.d = a14;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            new F10(65535);
FuzzerInjectionPoint(10);
            new F10(1756468331);
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    new C6(f0, f0);
FuzzerInjectionPoint(14);
    new C6();
FuzzerInjectionPoint(15);
    for (let i21 = 0, i22 = 10;

        (() => {
FuzzerInjectionPoint(17);
            i22 << i22;
FuzzerInjectionPoint(18);
            i22 % i22;
FuzzerInjectionPoint(19);
            const v25 = i21 !== i21;
FuzzerInjectionPoint(20);
            v25 && v25;
FuzzerInjectionPoint(21);
            return i21;
FuzzerInjectionPoint(22);
        })();

        ) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v31 = f0(f0, f0, f0);
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(30);
f0(f0, v31, f0);