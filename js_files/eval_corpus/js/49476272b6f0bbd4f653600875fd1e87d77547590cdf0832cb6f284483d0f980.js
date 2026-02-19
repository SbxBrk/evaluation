
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-181126087,13,64,-11,1683222890];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    try { v2.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        const v6 = !(!v2);
FuzzerInjectionPoint(7);
        v6 || v6;
FuzzerInjectionPoint(8);
        class C8 {

            constructor(a10, a11, a12) {
FuzzerInjectionPoint(10);
                this.m("3", "XKYc", v0, v6);
FuzzerInjectionPoint(11);
            }

        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();