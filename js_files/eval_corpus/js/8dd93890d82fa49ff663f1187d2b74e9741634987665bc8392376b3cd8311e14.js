
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
function f9() {
FuzzerInjectionPoint(3);
    Number.isFinite();
FuzzerInjectionPoint(4);
    const v19 = {

        [41803]: Infinity,

        f: "execution",

        b: Infinity,

        __proto__: "execution",

        o(a16, a17) {
FuzzerInjectionPoint(10);
            a17();
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f20() {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new Uint8ClampedArray(512);
FuzzerInjectionPoint(17);
new Uint8Array();
FuzzerInjectionPoint(18);
function f28() {
FuzzerInjectionPoint(19);
    function f31(a32, a33, a34, a35) {
FuzzerInjectionPoint(20);
        a33[41803] = a33;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f20();
FuzzerInjectionPoint(23);
    for (let v37 = 0; v37 < 100; v37++) {
FuzzerInjectionPoint(24);
        f9();
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    let v39 = undefined;
FuzzerInjectionPoint(27);
    const v40 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(28);
    const v41 = [536870912,4];
FuzzerInjectionPoint(29);
    v40.a;
FuzzerInjectionPoint(30);
    v39 = v41;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f28();
FuzzerInjectionPoint(33);
f28();