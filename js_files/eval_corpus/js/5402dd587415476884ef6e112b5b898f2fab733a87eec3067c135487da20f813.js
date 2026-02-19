
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Date();
FuzzerInjectionPoint(2);
[true];
FuzzerInjectionPoint(3);
[7n,Date];
FuzzerInjectionPoint(4);
[true,true,Date];
FuzzerInjectionPoint(5);
class C8 {

    static b;

}
FuzzerInjectionPoint(8);
new C8();
FuzzerInjectionPoint(9);
function f11(a12, a13) {
FuzzerInjectionPoint(10);
    a12 ?? a12;
FuzzerInjectionPoint(11);
    BigUint64Array();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f17() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f17, "toString", { writable: true, configurable: true, enumerable: true, value: f11 });
FuzzerInjectionPoint(16);
const v18 = [-865879.4747004735];
FuzzerInjectionPoint(17);
function f19() {
FuzzerInjectionPoint(18);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(20);
        const v22 = v21 * v21;
FuzzerInjectionPoint(21);
        let v23 = 1.821795989686298e+307;
FuzzerInjectionPoint(22);
        --v23;
FuzzerInjectionPoint(23);
        class C27 {

        }
FuzzerInjectionPoint(25);
        try { C27(); } catch (e) {}
FuzzerInjectionPoint(26);
        const v29 = new C27();
FuzzerInjectionPoint(27);
        class C30 extends C27 {

            #a = 2026702522;

            [v23];

            set e(a32) {
FuzzerInjectionPoint(31);
                this.f = C8;
FuzzerInjectionPoint(32);
                new Proxy(this, { apply: Date, call: f19, getPrototypeOf: Date, setPrototypeOf: Date });
FuzzerInjectionPoint(33);
            }

            static [v29];

        }
FuzzerInjectionPoint(36);
        v22 + v22;
FuzzerInjectionPoint(37);
        v21 - v21;
FuzzerInjectionPoint(38);
        const v38 = [];
FuzzerInjectionPoint(39);
        try { v38.push(); } catch (e) {}
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    function f40(a41) {
FuzzerInjectionPoint(42);
        const v42 = { ...v18 };
FuzzerInjectionPoint(43);
        v42[0] = v42;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    f40();
FuzzerInjectionPoint(46);
    const v44 = [-12,-723609398,3];
FuzzerInjectionPoint(47);
    function F45(a47, a48) {
FuzzerInjectionPoint(48);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(49);
        this(v44);
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f19();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(54);
f19();