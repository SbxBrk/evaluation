
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}

const v7 = -Infinity;
FuzzerInjectionPoint(4);
class C9 {

    set c(a11) {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v15 = [-1.7976931348623157e+308,3.9057291015670597,-2.0,8.967077158478727,-372963.5471694883,-1000000.0,-953.4816129683481,-510052.8882779016,1000000000000.0,-0.8199139420072488];
FuzzerInjectionPoint(9);
[5.702651134462588,-Infinity,962.886134445167,-2.2250738585072014e-308,-511.5956642728998];
FuzzerInjectionPoint(10);
[-Infinity,2.220446049250313e-16,-4.0,0.4087060711789524,0.12387704543066236,-7.25199010626455e+307];
FuzzerInjectionPoint(11);
new Float64Array();
FuzzerInjectionPoint(12);
const v25 = 536870889n + 536870889n;
FuzzerInjectionPoint(13);
const v28 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(14);
class C29 {

}
FuzzerInjectionPoint(16);
const v31 = v15[2];
FuzzerInjectionPoint(17);
v7 ^ v31;
FuzzerInjectionPoint(18);
function F33(a35, a36, a37) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(22);
    function F40(a42, a43, a44) {
FuzzerInjectionPoint(23);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
        delete this[a43];
FuzzerInjectionPoint(25);
        Object.defineProperty(Array, "c", { configurable: true, value: F40 });
FuzzerInjectionPoint(26);
        const v48 = v31 >> -38163;
FuzzerInjectionPoint(27);
        +v31;
FuzzerInjectionPoint(28);
        v48 * -38163;
FuzzerInjectionPoint(29);
        try { new a44(Uint32Array, v25, 257, a44); } catch (e) {}
FuzzerInjectionPoint(30);
        this.c = Array;
FuzzerInjectionPoint(31);
    }

    new F40(F40, 4294967295n, v28);

}