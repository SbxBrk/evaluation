
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    #g;

    static #b;

    [4294967296];

}
FuzzerInjectionPoint(6);
new C2();
FuzzerInjectionPoint(7);
const v4 = new C2();
FuzzerInjectionPoint(8);
v4[4294967296];
FuzzerInjectionPoint(9);
const v8 = new Float64Array(255);
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    try { a11.map(v8); } catch (e) {}
FuzzerInjectionPoint(12);
    const v14 = { arguments: Array };
FuzzerInjectionPoint(13);
    v14.e = v14;
FuzzerInjectionPoint(14);
    function f16() {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f18() {
FuzzerInjectionPoint(17);
        const v19 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
        for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(19);
            Object.defineProperty(v19, -2, { get: Array, set: f16 });
FuzzerInjectionPoint(20);
            [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(21);
            try { ArrayBuffer.apply(1n, v19); } catch (e) {}
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f18();
FuzzerInjectionPoint(25);
    f18();
FuzzerInjectionPoint(26);
    %OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(27);
    f18();
FuzzerInjectionPoint(28);
    return v14;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f10();
FuzzerInjectionPoint(31);
const v28 = new C2();
FuzzerInjectionPoint(32);
v28[4294967296];
FuzzerInjectionPoint(33);
new C2();
FuzzerInjectionPoint(34);
162 >> 162;
FuzzerInjectionPoint(35);
new Int16Array(162);
FuzzerInjectionPoint(36);
1 + 1;
FuzzerInjectionPoint(37);
new Int16Array(1);
FuzzerInjectionPoint(38);
[-836.5797849714245,7.309893519814984e+307,1000000.0,-774153.756587323,1000000000000.0,0.8327615891943367,-765.492521043781,0.2016419366522807,-1000000.0];
FuzzerInjectionPoint(39);
function f42(a43) {
FuzzerInjectionPoint(40);
    function f44(a45) {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    f44.e = f44;
FuzzerInjectionPoint(43);
    const v47 = Symbol.dispose;
FuzzerInjectionPoint(44);
    const v49 = {

        [v47]() {
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    class C50 {

    }
FuzzerInjectionPoint(50);
    C50.h = C50;
FuzzerInjectionPoint(51);
    return C50;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f42(f42(f42));