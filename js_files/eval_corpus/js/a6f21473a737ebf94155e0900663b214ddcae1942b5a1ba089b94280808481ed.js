
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [34567];
FuzzerInjectionPoint(2);
const v4 = [0.47449828759740453];
FuzzerInjectionPoint(3);
const v6 = {};
FuzzerInjectionPoint(4);
function f7(a8, a9) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v11 = Math.expm1();
FuzzerInjectionPoint(7);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f18() {
FuzzerInjectionPoint(11);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v21 = /abc?/musg;
FuzzerInjectionPoint(15);
const v22 = /W/dsgi;
FuzzerInjectionPoint(16);
const v23 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(17);
function f24(a25, a26) {
FuzzerInjectionPoint(18);
    const v30 = {

        ...BigInt64Array,

        maxByteLength: -65536,

        maxByteLength: 2135,

        ...a25,

        type: "-2",

        __proto__: v4,

        p(a28, a29) {
FuzzerInjectionPoint(26);
        },

        105: a25,

    };
FuzzerInjectionPoint(29);
    const v31 = v30?.some;
FuzzerInjectionPoint(30);
    try { new v31(v11); } catch (e) {}
FuzzerInjectionPoint(31);
    v30[105]?.__lookupSetter__;
FuzzerInjectionPoint(32);
    function F35(a37, a38, a39) {
FuzzerInjectionPoint(33);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    eval();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
try { new f24(v2, v2); } catch (e) {}
FuzzerInjectionPoint(38);
f24(v22, v22);
FuzzerInjectionPoint(39);
f24(v21.__proto__, f24);
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(41);
f24(v23, v21);