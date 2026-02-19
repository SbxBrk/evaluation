
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    BigUint64Array();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f7, "toString", { writable: true, configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(8);
const v8 = [-865879.4747004735];
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
        const v12 = v11 * v11;
FuzzerInjectionPoint(13);
        let v13 = 1.821795989686298e+307;
FuzzerInjectionPoint(14);
        --v13;
FuzzerInjectionPoint(15);
        class C17 {

        }
FuzzerInjectionPoint(17);
        try { C17(); } catch (e) {}
FuzzerInjectionPoint(18);
        const v19 = new C17();
FuzzerInjectionPoint(19);
        class C20 extends C17 {

            #a = 2026702522;

            [2026702522];

            #valueOf(a22, a23, a24, a25) {
FuzzerInjectionPoint(23);
                v19[4294967296] /= 4;
FuzzerInjectionPoint(24);
            }

            static [v19];

        }
FuzzerInjectionPoint(27);
        v12 + v12;
FuzzerInjectionPoint(28);
        v11 - v11;
FuzzerInjectionPoint(29);
        v10[v11];
FuzzerInjectionPoint(30);
        const v29 = [];
FuzzerInjectionPoint(31);
        try { v29.push(); } catch (e) {}
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    function f31(a32) {
FuzzerInjectionPoint(34);
        const v34 = {

            ...v8,

            get f() {
FuzzerInjectionPoint(37);
            },

        };
FuzzerInjectionPoint(39);
        v34[0] = v34;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    f31();
FuzzerInjectionPoint(42);
    const v36 = [-12,-723609398,3];
FuzzerInjectionPoint(43);
    function F37(a39, a40) {
FuzzerInjectionPoint(44);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
        this(v36);
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f9();
FuzzerInjectionPoint(49);
f9();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(51);
f9();