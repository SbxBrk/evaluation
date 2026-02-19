
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
try { f0["codePointAt"](f0, 268435441n, 12n); } catch (e) {}
FuzzerInjectionPoint(6);
const v8 = Symbol.iterator;
FuzzerInjectionPoint(7);
const v17 = {

    [v8]() {
FuzzerInjectionPoint(9);
        let v10 = 10;
FuzzerInjectionPoint(10);
        const v16 = {

            next() {
FuzzerInjectionPoint(12);
                v10--;
FuzzerInjectionPoint(13);
                const v14 = v10 == 0;
FuzzerInjectionPoint(14);
                return { done: v14, value: v10 };
FuzzerInjectionPoint(15);
            },

        };
FuzzerInjectionPoint(17);
        return v16;
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
const v18 = new Uint8ClampedArray();
FuzzerInjectionPoint(21);
const v19 = new Uint8ClampedArray();
FuzzerInjectionPoint(22);
new Int8Array(3888);
FuzzerInjectionPoint(23);
const v23 = [];
FuzzerInjectionPoint(24);
new Int8Array();
FuzzerInjectionPoint(25);
const v26 = v19.findLastIndex(f0);
FuzzerInjectionPoint(26);
const t24 = "codePointAt";
FuzzerInjectionPoint(27);
t24[Uint8ClampedArray] = v18;
FuzzerInjectionPoint(28);
Date.parse(v26);
FuzzerInjectionPoint(29);
Math.sin(v23);