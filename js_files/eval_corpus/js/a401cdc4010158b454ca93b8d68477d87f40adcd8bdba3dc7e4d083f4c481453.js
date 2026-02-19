
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const t2 = C3.constructor;
FuzzerInjectionPoint(4);
new t2();
FuzzerInjectionPoint(5);
let v6;
FuzzerInjectionPoint(6);
try { v6 = new C3(); } catch (e) {}
FuzzerInjectionPoint(7);
9 / 9;
FuzzerInjectionPoint(8);
class C11 {

    f;

    constructor(a13, a14) {
FuzzerInjectionPoint(11);
        a14[45];
FuzzerInjectionPoint(12);
        try {
FuzzerInjectionPoint(13);
            try {
FuzzerInjectionPoint(14);
                super.setUTCMinutes(C11, a14);
FuzzerInjectionPoint(15);
            } catch(e17) {
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            try {
FuzzerInjectionPoint(18);
                C3.cos();
FuzzerInjectionPoint(19);
            } catch(e19) {
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            super.n(64, 64, a13);
FuzzerInjectionPoint(22);
        } catch(e21) {
FuzzerInjectionPoint(23);
            e21.message = e21;
FuzzerInjectionPoint(24);
            for (let i24 = 0, i25 = 10; i25; i24++, i25--) {
FuzzerInjectionPoint(25);
                for (let v32 = 0; v32 < 32; v32++) {
FuzzerInjectionPoint(26);
                    C3["p" + v32] = v32;
FuzzerInjectionPoint(27);
                    switch (v6) {

                    }
FuzzerInjectionPoint(29);
                }
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
    }

    2147483649 = -1024;

}
FuzzerInjectionPoint(35);
new C11(64, C11);
FuzzerInjectionPoint(36);
function f36(a37, a38, a39) {
FuzzerInjectionPoint(37);
    a39 ?? a39;
FuzzerInjectionPoint(38);
    return f36;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
try { f36(C3, 9, C3); } catch (e) {}
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f36);
FuzzerInjectionPoint(42);
f36(f36, f36, f36);