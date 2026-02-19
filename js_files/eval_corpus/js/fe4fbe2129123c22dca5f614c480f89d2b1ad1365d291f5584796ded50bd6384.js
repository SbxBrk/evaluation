
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(257);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = 0;
FuzzerInjectionPoint(4);
t0();
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
function F8(a10) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C11 extends F8 {

}
FuzzerInjectionPoint(11);
new Float32Array();
FuzzerInjectionPoint(12);
new Uint8ClampedArray(4096);
FuzzerInjectionPoint(13);
new BigInt64Array(128);
FuzzerInjectionPoint(14);
typeof 257 === "object";
FuzzerInjectionPoint(15);
const t13 = "object";
FuzzerInjectionPoint(16);
t13.length ^= 128;
FuzzerInjectionPoint(17);
[-2.220446049250313e-16,1.490303583151128e+308,NaN];
FuzzerInjectionPoint(18);
[0.24902695611483916,-987.502574162676,-Infinity,316527.76353311935,882951.7061961093,-942860.5366837905,-1.0,NaN,726827.6955170494,0.9373482209940492];
FuzzerInjectionPoint(19);
function f24() {
FuzzerInjectionPoint(20);
    function f25(a26) {
FuzzerInjectionPoint(21);
        const v27 = {};
FuzzerInjectionPoint(22);
        return Uint8Array;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v30 = new Float32Array();
FuzzerInjectionPoint(26);
const v31 = v30.constructor;
FuzzerInjectionPoint(27);
const v32 = new v31(6);
FuzzerInjectionPoint(28);
v31.from(v32);