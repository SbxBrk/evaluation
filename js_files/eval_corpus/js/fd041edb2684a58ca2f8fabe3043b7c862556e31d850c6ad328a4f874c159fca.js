
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F12(a14) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F12();
FuzzerInjectionPoint(5);
new F12();
FuzzerInjectionPoint(6);
class C18 extends F12 {

    #g = -1.0;

}
FuzzerInjectionPoint(9);
new C18();
FuzzerInjectionPoint(10);
new C18();
FuzzerInjectionPoint(11);
new C18();
FuzzerInjectionPoint(12);
let v26 = undefined;
FuzzerInjectionPoint(13);
v26 = {};
FuzzerInjectionPoint(14);
[-865879.4747004735];
FuzzerInjectionPoint(15);
function f31() {
FuzzerInjectionPoint(16);
    for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(17);
        v33 - v33;
FuzzerInjectionPoint(18);
        const v35 = [-865879.4747004735];
FuzzerInjectionPoint(19);
        Uint8Array.bind().c;
FuzzerInjectionPoint(20);
        function f39(a40) {
FuzzerInjectionPoint(21);
            const v43 = {

                a: v33,

                ...v35,

                set a(a42) {
FuzzerInjectionPoint(25);
                    super[a42] = this;
FuzzerInjectionPoint(26);
                },

            };
FuzzerInjectionPoint(28);
            ({})[105];
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        f39();
FuzzerInjectionPoint(31);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(32);
        class C49 {

            static {
FuzzerInjectionPoint(34);
                function f51() {
FuzzerInjectionPoint(35);
                    return f51;
FuzzerInjectionPoint(36);
                }
FuzzerInjectionPoint(37);
                function f52(a53) {
FuzzerInjectionPoint(38);
                }
FuzzerInjectionPoint(39);
                const v54 = [-1073741824,15,268435441,-2,4294967295];
FuzzerInjectionPoint(40);
                new Proxy(v54, {});
FuzzerInjectionPoint(41);
                Object.defineProperty(this, -2, { enumerable: true, get: f51, set: f52 });
FuzzerInjectionPoint(42);
            }

        }
FuzzerInjectionPoint(44);
        `e${0.01916964444945002}bigint${756.4570650827761}symbol`;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    const v61 = { 1073741825: "name" };
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f31();
FuzzerInjectionPoint(49);
f31();
FuzzerInjectionPoint(50);
f31();