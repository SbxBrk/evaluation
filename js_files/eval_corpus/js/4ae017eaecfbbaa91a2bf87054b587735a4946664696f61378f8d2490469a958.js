
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2.1153718735765503,0.188841247244515,0.5908036254401255,2.220446049250313e-16];
FuzzerInjectionPoint(2);
[-8.083529135319953e+307,1000000000.0,1.644720170998837e+308,2.220446049250313e-16,1000000.0,1.7657656065038605e+308,0.1253922278749986];
FuzzerInjectionPoint(3);
[4096,-1504,-128,536870912,64,-35598,31962];
FuzzerInjectionPoint(4);
[-881097005,512];
FuzzerInjectionPoint(5);
const v4 = [-536870912,3,0];
FuzzerInjectionPoint(6);
/(ab)/mudgiy;
FuzzerInjectionPoint(7);
const v6 = /(?!(a))\1?/mudsi;
FuzzerInjectionPoint(8);
/m/mgiy;
FuzzerInjectionPoint(9);
const v8 = [887.9081211690777];
FuzzerInjectionPoint(10);
[-7.984928272742334e+307];
FuzzerInjectionPoint(11);
[1.7976931348623157e+308,-0.0,2.0,-1000000.0,1e-15,-1000000000000.0,-4.0,-Infinity,-1.601340332460951e+308];
FuzzerInjectionPoint(12);
for (let v12 = 0; v12 < 25; v12++) {
FuzzerInjectionPoint(13);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(14);
        const v36 = {

            toString(a15, a16, a17, a18) {
FuzzerInjectionPoint(16);
                const v19 = a18();
FuzzerInjectionPoint(17);
                v19 | v19;
FuzzerInjectionPoint(18);
                function F21() {
FuzzerInjectionPoint(19);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                class C24 extends Date {

                }
FuzzerInjectionPoint(23);
                class C25 {

                    constructor(a27, a28, a29, a30) {
FuzzerInjectionPoint(25);
                        try { a29.UTC(this, a30, F21); } catch (e) {}
FuzzerInjectionPoint(26);
                    }

                }
FuzzerInjectionPoint(28);
                new C25(Date, v8, C24);
FuzzerInjectionPoint(29);
            },

            arguments: v4,

            f: v12,

            set d(a34) {
FuzzerInjectionPoint(33);
                super[a34] = a34 >>> v6;
FuzzerInjectionPoint(34);
            },

        };
FuzzerInjectionPoint(36);
        try { v36.toString(); } catch (e) {}
FuzzerInjectionPoint(37);
        typeof c === "boolean";
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
}