
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { a: -4294967295 };
FuzzerInjectionPoint(2);
try { ("bigint").codePointAt("bigint"); } catch (e) {}
FuzzerInjectionPoint(3);
let v8 = 960.5825199297758;
FuzzerInjectionPoint(4);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a14.split("bigint", a14);
FuzzerInjectionPoint(7);
    this.c = "dotAll";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F10(v8, 0.8271347499525721, "bigint", v8);
FuzzerInjectionPoint(10);
v8++;
FuzzerInjectionPoint(11);
const v21 = [11,-46062,11,8402];
FuzzerInjectionPoint(12);
for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(13);
    v21[v22];
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f24(a25, a26) {
FuzzerInjectionPoint(16);
    function f27() {
FuzzerInjectionPoint(17);
        const v37 = {

            m(a29, a30, a31) {
FuzzerInjectionPoint(19);
                try { a31.p(a30, undefined); } catch (e) {}
FuzzerInjectionPoint(20);
                for (const v33 of a31) {
FuzzerInjectionPoint(21);
                }
FuzzerInjectionPoint(22);
            },

            p(a35, a36) {
FuzzerInjectionPoint(24);
                this.a = this;
FuzzerInjectionPoint(25);
            },

        };
FuzzerInjectionPoint(27);
        try { v37.m(a25, v37); } catch (e) {}
FuzzerInjectionPoint(28);
        v37.p();
FuzzerInjectionPoint(29);
        v37["p"]();
FuzzerInjectionPoint(30);
        const v43 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(31);
        v43[102] = 122;
FuzzerInjectionPoint(32);
        Object.defineProperty(v43, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(33);
        const v46 = {

            get f() {
FuzzerInjectionPoint(35);
            },

        };
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    try { f27(); } catch (e) {}
FuzzerInjectionPoint(39);
    f27();
FuzzerInjectionPoint(40);
    const v50 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(41);
    function f51(a52, a53) {
FuzzerInjectionPoint(42);
        a53 ?? a53;
FuzzerInjectionPoint(43);
        %OptimizeFunctionOnNextCall(f27);
FuzzerInjectionPoint(44);
        f27();
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    v50.toString = f51;
FuzzerInjectionPoint(47);
    class C56 extends Set {

        constructor(a58, a59) {
FuzzerInjectionPoint(49);
        }

        [v50] = v50;

    }
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f24();