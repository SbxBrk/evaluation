
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = 1024 >>> Uint32Array;
FuzzerInjectionPoint(3);
    constructor.c = constructor;
FuzzerInjectionPoint(4);
    const v9 = constructor(constructor, constructor, constructor).Intl;
FuzzerInjectionPoint(5);
    try { v9(); } catch (e) {}
FuzzerInjectionPoint(6);
    v9.Collator.supportedLocalesOf(constructor);
FuzzerInjectionPoint(7);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(8);
        v13++;
FuzzerInjectionPoint(9);
        function f15(a16, a17) {
FuzzerInjectionPoint(10);
            a16.d = a16;
FuzzerInjectionPoint(11);
            a17++;
FuzzerInjectionPoint(12);
            return f15;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(15);
            function f23(a24, a25, a26) {
FuzzerInjectionPoint(16);
                a26.length;
FuzzerInjectionPoint(17);
                return a24;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            try { f23.toString(); } catch (e) {}
FuzzerInjectionPoint(20);
            f23(f23, f23, f15);
FuzzerInjectionPoint(21);
            const v33 = Symbol.iterator;
FuzzerInjectionPoint(22);
            v33.description;
FuzzerInjectionPoint(23);
            Symbol.for();
FuzzerInjectionPoint(24);
            const v37 = {

                [v33]() {
FuzzerInjectionPoint(26);
                },

            };
FuzzerInjectionPoint(28);
            v37.a = v37;
FuzzerInjectionPoint(29);
            const v38 = new Uint16Array();
FuzzerInjectionPoint(30);
            v38[Symbol] = 12;
FuzzerInjectionPoint(31);
            const v39 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(32);
            let v40;
FuzzerInjectionPoint(33);
            try { v40 = v39.reduceRight(f15); } catch (e) {}
FuzzerInjectionPoint(34);
            v40.name;
FuzzerInjectionPoint(35);
            let {...v42} = f15;
FuzzerInjectionPoint(36);
            try { v42.d(Uint16Array, constructor); } catch (e) {}
FuzzerInjectionPoint(37);
            class C45 extends Date {

            }
FuzzerInjectionPoint(39);
            const v46 = new C45(C45);
FuzzerInjectionPoint(40);
            const v47 = v46?.getDay;
FuzzerInjectionPoint(41);
            try { new v47(); } catch (e) {}
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        f19();
FuzzerInjectionPoint(44);
        v13 * v6;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return f2;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v51 = f2();
FuzzerInjectionPoint(49);
f2(f2, 1024, f2);
FuzzerInjectionPoint(50);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(51);
f2(v51, v51, v51);