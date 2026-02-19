
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [536870912,4];
FuzzerInjectionPoint(4);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(5);
            0 >>> 0;
FuzzerInjectionPoint(6);
            return [0, 10];
FuzzerInjectionPoint(7);
        })();

        i7 || i7, i7;

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v14 = v3[7];
FuzzerInjectionPoint(12);
    const v15 = v14 ?? v14;
FuzzerInjectionPoint(13);
    v15 ?? v15;
FuzzerInjectionPoint(14);
    function f17() {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v19 = [162419025,-5978,-4294967296];
FuzzerInjectionPoint(17);
    [-6,536870889];
FuzzerInjectionPoint(18);
    class C21 {

        static #p(a23, a24, a25) {
FuzzerInjectionPoint(20);
        }

        #n(a27, a28, a29, a30) {
FuzzerInjectionPoint(22);
            a28(v19);
FuzzerInjectionPoint(23);
            f17();
FuzzerInjectionPoint(24);
        }

    }
FuzzerInjectionPoint(26);
    try { C21.apply(null, C21); } catch (e) {}
FuzzerInjectionPoint(27);
    try { C21(); } catch (e) {}
FuzzerInjectionPoint(28);
    const v35 = [-865879.4747004735];
FuzzerInjectionPoint(29);
    function f36() {
FuzzerInjectionPoint(30);
        for (let v37 = 0; v37 < 5; v37++) {
FuzzerInjectionPoint(31);
            [];
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        const v41 = {

            ...v35,

            set b(a40) {
FuzzerInjectionPoint(36);
            },

        };
FuzzerInjectionPoint(38);
        v41[0] = v41;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f36();
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f2();
FuzzerInjectionPoint(43);
f2();
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(45);
f2();