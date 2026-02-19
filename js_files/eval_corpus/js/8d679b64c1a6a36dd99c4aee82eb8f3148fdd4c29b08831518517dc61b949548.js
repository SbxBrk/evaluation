
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-18169];
FuzzerInjectionPoint(2);
const v4 = [268435456,255,9223372036854775807,536870912,4294967297,-2121894779,-47813,46802,-1,-27059];
FuzzerInjectionPoint(3);
[-65535,2074084305,7,1811293274,15574,9739];
FuzzerInjectionPoint(4);
function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v15 = this?.constructor;
FuzzerInjectionPoint(7);
    try { new v15(v3, "catch", "catch", F9); } catch (e) {}
FuzzerInjectionPoint(8);
    a11 + a11;
FuzzerInjectionPoint(9);
    a14[3] = a14;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

    0x00, 0x05, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(17);
v19.exports;
FuzzerInjectionPoint(18);
const v21 = new F9(1343769556, "catch", "q", "catch");
FuzzerInjectionPoint(19);
v21.h;
FuzzerInjectionPoint(20);
const v23 = new F9(v4, "q", "EPSILON", "q");
FuzzerInjectionPoint(21);
const v24 = [-1000.0,0.7450776787292706,2.2250738585072014e-308,-1000.0,-117.61858385497612,-46844.24190719484,1.5586213738445479e+308,-4.208198633761642];
FuzzerInjectionPoint(22);
const v25 = [-1.7976931348623157e+308,NaN,0.6422422131809975,1.7976931348623157e+308];
FuzzerInjectionPoint(23);
const v29 = {

    toString(a27, a28) {
FuzzerInjectionPoint(25);
    },

};
FuzzerInjectionPoint(27);
function f30(a31, a32) {
FuzzerInjectionPoint(28);
    a31[1];
FuzzerInjectionPoint(29);
    const v35 = Symbol.iterator;
FuzzerInjectionPoint(30);
    const v43 = {

        [v35]() {
FuzzerInjectionPoint(32);
            const v42 = {

                next() {
FuzzerInjectionPoint(34);
                    const v40 = 10 == 0;
FuzzerInjectionPoint(35);
                    const v41 = { done: v40 };
FuzzerInjectionPoint(36);
                },

            };
FuzzerInjectionPoint(38);
        },

    };
FuzzerInjectionPoint(40);
    const v47 = {

        ...a32,

        p(a45, a46) {
FuzzerInjectionPoint(43);
            return v25;
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return v47;
FuzzerInjectionPoint(47);
}

try { f30(v23, v23); } catch (e) {}
FuzzerInjectionPoint(49);
f30(v25, f30(v24, v29));