
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 54441;
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4 * a4;
FuzzerInjectionPoint(5);
    const v10 = {

        [336374037](a8) {
FuzzerInjectionPoint(7);
            super.m();
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(13);
        let v15 = 0;
FuzzerInjectionPoint(14);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(15);
            function f17() {
FuzzerInjectionPoint(16);
                return f17;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            const v18 = f17.toString();
FuzzerInjectionPoint(19);
            v18.trimRight();
FuzzerInjectionPoint(20);
            const v20 = v18.constructor;
FuzzerInjectionPoint(21);
            v20?.call;
FuzzerInjectionPoint(22);
            try { v20.fromCodePoint(6); } catch (e) {}
FuzzerInjectionPoint(23);
            v1 /= v1;
FuzzerInjectionPoint(24);
            for (let v23 = 0; v23 < 100; v23++) {
FuzzerInjectionPoint(25);
                f3(v1, v1);
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            v15++;
FuzzerInjectionPoint(28);
            v15 < 1;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
    }

}
FuzzerInjectionPoint(32);
new C11();
FuzzerInjectionPoint(33);
class C29 extends C11 {

    m(a31, a32, a33, a34) {
FuzzerInjectionPoint(35);
        const v35 = {};
FuzzerInjectionPoint(36);
        const v36 = {};
FuzzerInjectionPoint(37);
        const t36 = {};
FuzzerInjectionPoint(38);
        t36.d = a34;
FuzzerInjectionPoint(39);
    }

}
FuzzerInjectionPoint(41);
new C29();