
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    } catch(e3) {
FuzzerInjectionPoint(4);
        let v4 = 10;
FuzzerInjectionPoint(5);
        for (; v4--;) {
FuzzerInjectionPoint(6);
            function F6() {
FuzzerInjectionPoint(7);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v8 = new F6();
FuzzerInjectionPoint(10);
            const v9 = new F6();
FuzzerInjectionPoint(11);
            new F6();
FuzzerInjectionPoint(12);
            class C14 extends F6 {

                static f = -65536n;

                static get PI() {
FuzzerInjectionPoint(15);
                    v9.of(this, v8);
FuzzerInjectionPoint(16);
                    F6 * this;
FuzzerInjectionPoint(17);
                }

            }
FuzzerInjectionPoint(19);
            new C14(1024n, -65536n, -65536n);
FuzzerInjectionPoint(20);
            new C14(1024n, 1024n, -29708n);
FuzzerInjectionPoint(21);
            new C14(F6, 1024n, -29708n);
FuzzerInjectionPoint(22);
            function F21(a23, a24, a25, a26) {
FuzzerInjectionPoint(23);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            function f27() {
FuzzerInjectionPoint(26);
                return a1;
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            function F28(a30) {
FuzzerInjectionPoint(29);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            class C31 {

                static p(a33, a34) {
FuzzerInjectionPoint(33);
                }

                static n(a36, a37) {
FuzzerInjectionPoint(35);
                }

            }
FuzzerInjectionPoint(37);
            function f38() {
FuzzerInjectionPoint(38);
                return f38;
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            function f39(a40, a41, a42, a43) {
FuzzerInjectionPoint(41);
                return e3;
FuzzerInjectionPoint(42);
            }
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
    } finally {
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return f0;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v44 = f0(f0, f0);
FuzzerInjectionPoint(49);
class C45 {

    constructor(a47, a48) {
FuzzerInjectionPoint(51);
        const v49 = this.e;
FuzzerInjectionPoint(52);
        v49(v49, this);
FuzzerInjectionPoint(53);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(54);
    }

    e = f0;

}
FuzzerInjectionPoint(57);
new C45(v44, C45);
FuzzerInjectionPoint(58);
new C45();