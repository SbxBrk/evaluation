
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/abc|def/muy;
FuzzerInjectionPoint(2);
const v1 = /(a\nl)/mvsgi;
FuzzerInjectionPoint(3);
const v3 = [];
FuzzerInjectionPoint(4);
try { Reflect.preventExtensions(v3); } catch (e) {}
FuzzerInjectionPoint(5);
new BigInt64Array();
FuzzerInjectionPoint(6);
Float64Array.d = Float64Array;
FuzzerInjectionPoint(7);
const v10 = new Float64Array();
FuzzerInjectionPoint(8);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
    a13.constructor;
FuzzerInjectionPoint(10);
    -a15;
FuzzerInjectionPoint(11);
    const v27 = {

        p(a19, a20) {
FuzzerInjectionPoint(13);
            a14.e &= 2;
FuzzerInjectionPoint(14);
            const v21 = this.b;
FuzzerInjectionPoint(15);
            const t2 = {};
FuzzerInjectionPoint(16);
            t2.f = v21;
FuzzerInjectionPoint(17);
            const v24 = {};
FuzzerInjectionPoint(18);
            v24.f = v21;
FuzzerInjectionPoint(19);
            v24.g = a20;
FuzzerInjectionPoint(20);
            const v25 = {};
FuzzerInjectionPoint(21);
            v25.f = v21;
FuzzerInjectionPoint(22);
            v25.g = a20;
FuzzerInjectionPoint(23);
            v25.h = 3405;
FuzzerInjectionPoint(24);
            const v26 = {};
FuzzerInjectionPoint(25);
            v26.f = v21;
FuzzerInjectionPoint(26);
            v26.g = a20;
FuzzerInjectionPoint(27);
            v26.h = v10;
FuzzerInjectionPoint(28);
            return a13;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    return v27;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f12.e = f12;
FuzzerInjectionPoint(34);
f12(v1);
FuzzerInjectionPoint(35);
try { (9).p(); } catch (e) {}
FuzzerInjectionPoint(36);
function f30() {
FuzzerInjectionPoint(37);
    for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(38);
        f12(v31);
FuzzerInjectionPoint(39);
        const v35 = {

            [Symbol]() {
FuzzerInjectionPoint(41);
            },

        };
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
function f36(a37, a38) {
FuzzerInjectionPoint(46);
    const t45 = ({ get: f30 }).get;
FuzzerInjectionPoint(47);
    t45();
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f36();
FuzzerInjectionPoint(50);
f36();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(52);
f30();