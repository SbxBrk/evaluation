
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    [9] = 9;

    #f = 9;

    #p(a5) {
FuzzerInjectionPoint(5);
        super[a5] = a5;
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }

    static ["-1024"];

    #b;

    #c;

}
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
const v8 = new C3();
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
function f10() {
FuzzerInjectionPoint(16);
    return C3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
[-4096];
FuzzerInjectionPoint(19);
[14,1775351988];
FuzzerInjectionPoint(20);
[4294967297,-256,65536,-1021250259,-1,695616296];
FuzzerInjectionPoint(21);
v8[v8];
FuzzerInjectionPoint(22);
const g = C3;
FuzzerInjectionPoint(23);
new Int8Array(1000);
FuzzerInjectionPoint(24);
new BigInt64Array(5);
FuzzerInjectionPoint(25);
new Uint8ClampedArray(1073741825);
FuzzerInjectionPoint(26);
new Uint32Array([536870912,4]);