
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [];
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v20 = {

        ...v1,

        ...v1,

        valueOf() {
FuzzerInjectionPoint(9);
            ("268435439")[5];
FuzzerInjectionPoint(10);
            const t0 = "dNd";
FuzzerInjectionPoint(11);
            t0[2699094064] -= v1;
FuzzerInjectionPoint(12);
            function f9(a10, a11) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            class C12 {

                constructor(a14, a15) {
FuzzerInjectionPoint(16);
                    f9();
FuzzerInjectionPoint(17);
                }

            }
FuzzerInjectionPoint(19);
            class C17 extends C12 {

            }
FuzzerInjectionPoint(21);
            ~Math.trunc(1073741824);
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    v20.valueOf();
FuzzerInjectionPoint(25);
    v20.valueOf();
FuzzerInjectionPoint(26);
    return v20;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v23 = f2();
FuzzerInjectionPoint(29);
v23.b = v23;
FuzzerInjectionPoint(30);
for (let v24 = 0; v24 < 100; v24++) {
FuzzerInjectionPoint(31);
    f2();
FuzzerInjectionPoint(32);
}