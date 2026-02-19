
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v13 = {

        set a(a4) {
FuzzerInjectionPoint(4);
            super[a4] = a4;
FuzzerInjectionPoint(5);
        },

        toString(a6, a7) {
FuzzerInjectionPoint(7);
            return f1;
FuzzerInjectionPoint(8);
        },

        next() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

        n(a10) {
FuzzerInjectionPoint(13);
            return a2;
FuzzerInjectionPoint(14);
        },

        [2098](a12) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    try { v13.n(); } catch (e) {}
FuzzerInjectionPoint(19);
    function f15() {
FuzzerInjectionPoint(20);
        return f1;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f15.caller = f15;
FuzzerInjectionPoint(23);
    function f16(a17) {
FuzzerInjectionPoint(24);
        return v13;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v18 = {};
FuzzerInjectionPoint(27);
    class C19 {

        static {
FuzzerInjectionPoint(29);
            this.length;
FuzzerInjectionPoint(30);
            function f22() {
FuzzerInjectionPoint(31);
                return f22;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            function f23(a24) {
FuzzerInjectionPoint(34);
                return v18;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            Object.defineProperty(this, -2, { enumerable: true, get: f22, set: f23 });
FuzzerInjectionPoint(37);
        }

    }
FuzzerInjectionPoint(39);
    let v26;
FuzzerInjectionPoint(40);
    try { v26 = Map(f16); } catch (e) {}
FuzzerInjectionPoint(41);
    return v26;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f1(f1);
FuzzerInjectionPoint(44);
const v28 = f1();
FuzzerInjectionPoint(45);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(46);
f1(v28);