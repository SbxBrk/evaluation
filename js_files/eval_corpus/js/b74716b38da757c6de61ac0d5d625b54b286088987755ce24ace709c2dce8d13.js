
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array();
FuzzerInjectionPoint(2);
const v6 = new Int16Array(230);
FuzzerInjectionPoint(3);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a9[50] = a9;
FuzzerInjectionPoint(6);
    a12[78];
FuzzerInjectionPoint(7);
    this.h = a10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F7(v6, 1024, Int16Array, v6);
FuzzerInjectionPoint(10);
new F7(v3, 14, Int16Array, v6);
FuzzerInjectionPoint(11);
Math.expm1(Math);
FuzzerInjectionPoint(12);
const v20 = Math.cosh();
FuzzerInjectionPoint(13);
new Float64Array();
FuzzerInjectionPoint(14);
const v27 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(15);
v27[3] = v27;
FuzzerInjectionPoint(16);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(17);
    0 || 0;
FuzzerInjectionPoint(18);
    v27.copyWithin(Uint8Array, v27);
FuzzerInjectionPoint(19);
    function F33(a35, a36, a37) {
FuzzerInjectionPoint(20);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
        ~a36;
FuzzerInjectionPoint(22);
        Object.defineProperty(this, "a", { enumerable: true, value: v20 });
FuzzerInjectionPoint(23);
        const v39 = a36 ?? a36;
FuzzerInjectionPoint(24);
        v39 > v39;
FuzzerInjectionPoint(25);
        a37?.entries;
FuzzerInjectionPoint(26);
        this.c = v27;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    new F33(F33, 4294967295n);
FuzzerInjectionPoint(29);
    new F33();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
[-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(32);