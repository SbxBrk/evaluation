
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1000000.0,-9.497461710294904e+307,0.5177411464009533];
FuzzerInjectionPoint(2);
[711253.5690560953];

[-0.0,-1.4155017633964722,-1.7976931348623157e+308,1.0,2.2250738585072014e-308,5.0,1.0];
FuzzerInjectionPoint(4);
new Int32Array(3);
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {

    a9[1274];
FuzzerInjectionPoint(7);
    new Uint8ClampedArray(SharedArrayBuffer(8, { maxByteLength: 512 }));
FuzzerInjectionPoint(8);
    return a9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v20 = new Uint8ClampedArray(129);
FuzzerInjectionPoint(11);
const v23 = new Int16Array(3350);

[-268435456,2072655159,-21170,-10708,1086623601,65537];
FuzzerInjectionPoint(13);
class C25 {

}
FuzzerInjectionPoint(15);
const v26 = [-2.220446049250313e-16,-318.5383526531242,-1000000000.0,4.0,-1.0202650864283073e+308,-3.0,258970.56660803664,-1e-15,1.566093803097005e+308,-5.0];
FuzzerInjectionPoint(16);
class C27 {

}

const v28 = new C27();
FuzzerInjectionPoint(19);
[255,8,-4,1,1318086974];
FuzzerInjectionPoint(20);
const v34 = new BigInt64Array();
FuzzerInjectionPoint(21);
function f35() {

    const v42 = {

        h: v20,

        d: C27,

        ...v26,

        g: -1741610950n,

        valueOf() {
FuzzerInjectionPoint(28);
            const v37 = this?.__defineGetter__;
FuzzerInjectionPoint(29);
            let v38;

            try { v38 = new v37(-268435456, v34); } catch (e) {}
FuzzerInjectionPoint(31);
            v38 ?? v38;
FuzzerInjectionPoint(32);
            ("dNd").padEnd();
FuzzerInjectionPoint(33);
        },

        b: v20,

        [3350]: -268435456,

        [v23]: v28,

        ...v26,

    };
FuzzerInjectionPoint(39);
    v42.valueOf(v42, v42, 64, v42, v42);
FuzzerInjectionPoint(40);
}

for (let v44 = 0; v44 < 100; v44++) {
FuzzerInjectionPoint(42);
    f35();
FuzzerInjectionPoint(43);
}