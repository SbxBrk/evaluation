
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F6(a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f9() {
FuzzerInjectionPoint(6);
        function f10(a11) {
FuzzerInjectionPoint(7);
            const v13 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(8);
            function F14(a16, a17, a18) {
FuzzerInjectionPoint(9);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            new F14();
FuzzerInjectionPoint(12);
            function f20() {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            new WeakSet(v13);
FuzzerInjectionPoint(15);
            for (const v29 of "execution") {
FuzzerInjectionPoint(16);
                gc("async");
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            class C33 {

            }
FuzzerInjectionPoint(20);
            function F34(a36, a37, a38) {
FuzzerInjectionPoint(21);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
                a38();
FuzzerInjectionPoint(23);
                Symbol.isConcatSpreadable;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            const v42 = new Uint32Array();
FuzzerInjectionPoint(26);
            function f44() {
FuzzerInjectionPoint(27);
                return {};
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            const v46 = {};
FuzzerInjectionPoint(30);
            function f47() {
FuzzerInjectionPoint(31);
                return v42;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            [f20,f47,...BigInt64Array] = f47();
FuzzerInjectionPoint(34);
            return f10;
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
        f10(f10);
FuzzerInjectionPoint(37);
        return f9;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    f9();
FuzzerInjectionPoint(40);
    f9();
FuzzerInjectionPoint(41);
    %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(42);
    f9();
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
new F6(-16n);
FuzzerInjectionPoint(45);
new F6(10n);
FuzzerInjectionPoint(46);
const v57 = { maxByteLength: 1073741825 };
FuzzerInjectionPoint(47);
new Int16Array(129);
FuzzerInjectionPoint(48);
const v63 = {

    a: 129,

    set b(a62) {
FuzzerInjectionPoint(51);
    },

};
FuzzerInjectionPoint(53);
for (const v64 in v63) {
FuzzerInjectionPoint(54);
}