
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
class C8 {

    static n(a10, a11, a12) {
FuzzerInjectionPoint(8);
        const v18 = {

            o(a15, a16) {
FuzzerInjectionPoint(10);
            },

            [Symbol]() {
FuzzerInjectionPoint(12);
            },

        };
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
(13n).constructor;
FuzzerInjectionPoint(17);
new Float64Array();
FuzzerInjectionPoint(18);
16n >> 16n;
FuzzerInjectionPoint(19);
const v25 = new C8();
FuzzerInjectionPoint(20);
new C8();
FuzzerInjectionPoint(21);
new C8();
FuzzerInjectionPoint(22);
const t21 = -1000000.0;
FuzzerInjectionPoint(23);
t21.b = -1000000.0;
FuzzerInjectionPoint(24);
function f33() {
FuzzerInjectionPoint(25);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(26);
        -v34;
FuzzerInjectionPoint(27);
        const v38 = Array(122);
FuzzerInjectionPoint(28);
        v38[26] = v25;
FuzzerInjectionPoint(29);
        const v39 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(30);
        const v40 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(31);
        const v41 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(32);
        function f42(a43, a44) {
FuzzerInjectionPoint(33);
            const v46 = {

                3: v40,

                [v38]: v39,

                valueOf() {
FuzzerInjectionPoint(37);
                },

                ...v41,

            };
FuzzerInjectionPoint(40);
        }
FuzzerInjectionPoint(41);
        f42(v41);
FuzzerInjectionPoint(42);
        f42(v34, v34);
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    return f33;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const t45 = f33();
FuzzerInjectionPoint(47);
t45();
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(49);
f33();