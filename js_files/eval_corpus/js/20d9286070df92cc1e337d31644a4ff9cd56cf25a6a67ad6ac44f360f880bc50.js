
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = gc();
FuzzerInjectionPoint(2);
const v3 = new Uint8Array();
FuzzerInjectionPoint(3);
v3.toReversed();
FuzzerInjectionPoint(4);
new Int8Array(13215299);
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    const v14 = {

        m(a10, a11) {
FuzzerInjectionPoint(8);
            gc({});
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v14.m(v14, v1, 13215299, v14);
FuzzerInjectionPoint(12);
    arguments[979] = arguments;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
[-4096,4294967296];
FuzzerInjectionPoint(16);
function F19(a21, a22, a23, a24) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    this.__lookupSetter__();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F19();