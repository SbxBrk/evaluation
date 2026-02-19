
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v7 = [0.8771302218028503,3.0,-951115.6139044102,351.1714637737282,-2.513243857423763,-821.1218904989111,-0.27531975748401116,Infinity,0.4891881321740865];
FuzzerInjectionPoint(4);
try { v7.indexOf(); } catch (e) {}
FuzzerInjectionPoint(5);
[-Infinity,440.3421480620093,299.11728334175564,-948489.8578773206,-1.0,2.220446049250313e-16,0.07151352968362723,9.316365495748155];
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    const v11 = [536870912,4];
FuzzerInjectionPoint(8);
    for (let [i27, i28] = (() => {
FuzzerInjectionPoint(9);
            class C13 {

            }
FuzzerInjectionPoint(11);
            function f14(a15) {
FuzzerInjectionPoint(12);
                a15 ?? a15;
FuzzerInjectionPoint(13);
                a15 >>> a15;
FuzzerInjectionPoint(14);
                const v23 = {

                    f: a15,

                    [0](a19) {
FuzzerInjectionPoint(17);
                    },

                    set g(a21) {
FuzzerInjectionPoint(19);
                        super.max(a21, C13, a15);
FuzzerInjectionPoint(20);
                    },

                };
FuzzerInjectionPoint(22);
                return v23;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f14();
FuzzerInjectionPoint(25);
            %OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(26);
            let v25 = 10;
FuzzerInjectionPoint(27);
            v25--;
FuzzerInjectionPoint(28);
            return [0, v25];
FuzzerInjectionPoint(29);
        })();

        (() => {
FuzzerInjectionPoint(31);
            i27 >>> i27;
FuzzerInjectionPoint(32);
            i28 && i28;
FuzzerInjectionPoint(33);
            function f31() {
FuzzerInjectionPoint(34);
                return f10;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            return i27;
FuzzerInjectionPoint(37);
        })();

        ) {
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    const v36 = v11[7];
FuzzerInjectionPoint(41);
    v36 ?? v36;
FuzzerInjectionPoint(42);
    v36 ?? v36;
FuzzerInjectionPoint(43);
    return C3;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f10();
FuzzerInjectionPoint(46);
f10();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(48);
const v41 = f10();
FuzzerInjectionPoint(49);
v41.b = v41;