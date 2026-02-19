
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(733);
FuzzerInjectionPoint(2);
new Uint16Array(5);
FuzzerInjectionPoint(3);
const v8 = new BigUint64Array(42);
FuzzerInjectionPoint(4);
const v11 = Symbol.iterator;
FuzzerInjectionPoint(5);
const v20 = {

    [v11]() {
FuzzerInjectionPoint(7);
        let v13 = 10;
FuzzerInjectionPoint(8);
        const v19 = {

            next() {
FuzzerInjectionPoint(10);
                v13--;
FuzzerInjectionPoint(11);
                const v17 = v13 == 0;
FuzzerInjectionPoint(12);
                return { done: v17, value: v13 };
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        return v19;
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
class C23 {

    static #f;

    get d() {
FuzzerInjectionPoint(21);
        v8.valueOf = 42;
FuzzerInjectionPoint(22);
        const v25 = 15655 === v2;
FuzzerInjectionPoint(23);
        v25[5] = v25;
FuzzerInjectionPoint(24);
        return v25 * 733;
FuzzerInjectionPoint(25);
    }

    static f = 733;

    [42];

    f = 42;

    static [-5];

    #h;

}
FuzzerInjectionPoint(32);
new C23();
FuzzerInjectionPoint(33);
new C23();
FuzzerInjectionPoint(34);
new C23();
FuzzerInjectionPoint(35);
function f30() {
FuzzerInjectionPoint(36);
    const v31 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(37);
    const v32 = {};
FuzzerInjectionPoint(38);
    function F34(a36) {
FuzzerInjectionPoint(39);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
        function f37(a38) {
FuzzerInjectionPoint(41);
            const v40 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(42);
            v40[2] = Float32Array;
FuzzerInjectionPoint(43);
            v40[1] = v40;
FuzzerInjectionPoint(44);
            v40.push(a38);
FuzzerInjectionPoint(45);
            const v43 = new WeakSet(v40);
FuzzerInjectionPoint(46);
            v43.constructor = f37;
FuzzerInjectionPoint(47);
            for (const v45 of "execution") {
FuzzerInjectionPoint(48);
                gc("async");
FuzzerInjectionPoint(49);
            }
FuzzerInjectionPoint(50);
            return a36;
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        f37(f37);
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    try {
FuzzerInjectionPoint(55);
        v32.getMonth(-65535n, 42);
FuzzerInjectionPoint(56);
    } catch(e52) {
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    new F34();
FuzzerInjectionPoint(59);
    v32.e = v32;
FuzzerInjectionPoint(60);
    for (const v54 in v32) {
FuzzerInjectionPoint(61);
        v32[3912271390] *= v31;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    return v32;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f30();
FuzzerInjectionPoint(66);
f30();
FuzzerInjectionPoint(67);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(68);
f30();