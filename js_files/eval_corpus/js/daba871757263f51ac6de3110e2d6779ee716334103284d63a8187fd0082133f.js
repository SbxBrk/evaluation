
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
const v5 = new Float32Array();
FuzzerInjectionPoint(3);
try { v5.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(4);
883.7415013541286 + 883.7415013541286;
FuzzerInjectionPoint(5);
class C9 {

    p(a11, a12) {
FuzzerInjectionPoint(7);
        const v13 = (a14, a15, a16) => {
FuzzerInjectionPoint(8);
        };
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
function f18() {
FuzzerInjectionPoint(12);
    const v19 = [536870912,4];
FuzzerInjectionPoint(13);
    v19[1] = v19;
FuzzerInjectionPoint(14);
    Object.defineProperty(v19, 7, { configurable: true, enumerable: true, value: v19 });
FuzzerInjectionPoint(15);
    for (let [i37, i38] = (() => {
FuzzerInjectionPoint(16);
            class C21 {

            }
FuzzerInjectionPoint(18);
            function f22(a23) {
FuzzerInjectionPoint(19);
                a23 ?? a23;
FuzzerInjectionPoint(20);
                const v25 = a23 >>> a23;
FuzzerInjectionPoint(21);
                v25 - v25;
FuzzerInjectionPoint(22);
                const v32 = {

                    f: a23,

                    [0](a28) {
FuzzerInjectionPoint(25);
                    },

                    set g(a30) {
FuzzerInjectionPoint(27);
                        super.max(a30, C21, a23);
FuzzerInjectionPoint(28);
                    },

                };
FuzzerInjectionPoint(30);
                v32[0] = v32;
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            let v33;
FuzzerInjectionPoint(33);
            try { v33 = f22(v19); } catch (e) {}
FuzzerInjectionPoint(34);
            v33 ?? v33;
FuzzerInjectionPoint(35);
            f22();
FuzzerInjectionPoint(36);
            %OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(37);
            return [0, 10];
FuzzerInjectionPoint(38);
        })();

        (() => {
FuzzerInjectionPoint(40);
            i38 !== i38;
FuzzerInjectionPoint(41);
            function f40() {
FuzzerInjectionPoint(42);
            }
FuzzerInjectionPoint(43);
            const t3 = f40.constructor;
FuzzerInjectionPoint(44);
            t3(C9);
FuzzerInjectionPoint(45);
            return i37;
FuzzerInjectionPoint(46);
        })();

        ) {
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    v19 ?? v19;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f18.apply();
FuzzerInjectionPoint(52);
f18();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(54);
f18();