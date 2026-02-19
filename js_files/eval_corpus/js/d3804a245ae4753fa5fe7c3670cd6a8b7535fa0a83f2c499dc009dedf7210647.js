
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F2();
FuzzerInjectionPoint(5);
new F2(-2);
FuzzerInjectionPoint(6);
class C8 extends F2 {

    #g = -1.0;

}
FuzzerInjectionPoint(9);
new C8();
FuzzerInjectionPoint(10);
new C8();
FuzzerInjectionPoint(11);
new C8();
FuzzerInjectionPoint(12);
let v16 = undefined;
FuzzerInjectionPoint(13);
v16 = {};
FuzzerInjectionPoint(14);
[-865879.4747004735];
FuzzerInjectionPoint(15);
function f21() {
FuzzerInjectionPoint(16);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(17);
        v23 - v23;
FuzzerInjectionPoint(18);
        const v25 = [-865879.4747004735];
FuzzerInjectionPoint(19);
        Uint8Array.bind().name;
FuzzerInjectionPoint(20);
        function f35(a36) {
FuzzerInjectionPoint(21);
            const v39 = {

                a: v23,

                ...v25,

                set a(a38) {
FuzzerInjectionPoint(25);
                    super[a38] = this;
FuzzerInjectionPoint(26);
                },

            };
FuzzerInjectionPoint(28);
            ({})[105];
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        f35();
FuzzerInjectionPoint(31);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(32);
        class C45 {

            static {
FuzzerInjectionPoint(34);
                function f47() {
FuzzerInjectionPoint(35);
                    return f47;
FuzzerInjectionPoint(36);
                }
FuzzerInjectionPoint(37);
                function f48(a49) {
FuzzerInjectionPoint(38);
                }
FuzzerInjectionPoint(39);
                const v50 = [-1073741824,15,268435441,-2,4294967295];
FuzzerInjectionPoint(40);
                new Proxy(v50, {});
FuzzerInjectionPoint(41);
                Object.defineProperty(this, -2, { enumerable: true, get: f47, set: f48 });
FuzzerInjectionPoint(42);
            }

        }
FuzzerInjectionPoint(44);
        `e${0.01916964444945002}bigint${-2.220446049250313e-16}symbol`;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    const v60 = {

        a: -4294967295,

        c: -163530867,

        [-869939044]: Symbol,

        a: -4294967295,

        3789: "name",

        set b(a59) {
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f21();
FuzzerInjectionPoint(57);
f21();
FuzzerInjectionPoint(58);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(59);
f21();