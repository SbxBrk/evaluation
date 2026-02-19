
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v5 = new Float64Array(4);
FuzzerInjectionPoint(3);
v5[1] = v5;
FuzzerInjectionPoint(4);
const v8 = new Int16Array(2891);
FuzzerInjectionPoint(5);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
    const v19 = {

        __proto__: v0,

        set d(a14) {
FuzzerInjectionPoint(9);
            const v15 = {};
FuzzerInjectionPoint(10);
            switch (v15) {

            }
FuzzerInjectionPoint(12);
            new Proxy(v0, v15);
FuzzerInjectionPoint(13);
            a14.c;
FuzzerInjectionPoint(14);
        },

        f: a12,

    };
FuzzerInjectionPoint(17);
    return v19;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f9(1, 2891, Float64Array);

v20.c = v20;
FuzzerInjectionPoint(21);
f9(2891, 4, 4);
FuzzerInjectionPoint(22);
function F22() {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
F22.arguments = F22;
FuzzerInjectionPoint(26);
function f24() {
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
for (const v25 in v8) {
FuzzerInjectionPoint(29);
    -v5;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
let v29 = 13486;
FuzzerInjectionPoint(32);
let v31 = ++v29;
FuzzerInjectionPoint(33);
v31--;
FuzzerInjectionPoint(34);
Math.trunc();
FuzzerInjectionPoint(35);
8495675 >>> (v0 + v20);
FuzzerInjectionPoint(36);
Symbol.toPrimitive;
FuzzerInjectionPoint(37);
function F38(a40) {
FuzzerInjectionPoint(38);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
    Symbol.for();
FuzzerInjectionPoint(40);
    this.propertyIsEnumerable(F22);
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
new F38();