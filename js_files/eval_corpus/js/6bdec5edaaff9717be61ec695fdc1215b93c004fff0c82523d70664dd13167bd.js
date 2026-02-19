
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new Int16Array(129);
FuzzerInjectionPoint(2);
let v5 = 64;
FuzzerInjectionPoint(3);
const v6 = !v2;
FuzzerInjectionPoint(4);
const v7 = --v2;
FuzzerInjectionPoint(5);
--v5;
FuzzerInjectionPoint(6);
Math.max();
FuzzerInjectionPoint(7);
+v6;
FuzzerInjectionPoint(8);
v7 ^ 143;
FuzzerInjectionPoint(9);
new BigInt64Array(143);
FuzzerInjectionPoint(10);
const v16 = new Int16Array(0);
FuzzerInjectionPoint(11);
class C17 extends Int16Array {

    set b(a19) {
FuzzerInjectionPoint(13);
    }

    #a = v16;

    #g;

}
FuzzerInjectionPoint(17);
Int16Array ?? BigInt64Array;
FuzzerInjectionPoint(18);
new C17();
FuzzerInjectionPoint(19);
new C17();
FuzzerInjectionPoint(20);
new C17();
FuzzerInjectionPoint(21);
const v24 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(22);
const v25 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(23);
function f29(a30, a31, a32, a33) {
FuzzerInjectionPoint(24);
    return a31;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v34 = f29(v25, -1199707794, v24);
FuzzerInjectionPoint(27);
f29(v25, 1792893264, v25);
FuzzerInjectionPoint(28);
const v37 = [-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(29);
class C38 {

}
FuzzerInjectionPoint(31);
for (let v41 = 0; v41 < 25; v41++) {
FuzzerInjectionPoint(32);
    for (let v42 = 0; v42 < 25; v42++) {
FuzzerInjectionPoint(33);
        const v50 = {

            e: v5,

            ...v37,

            [-1199707794]: v42,

            d: v42,

            1: v16,

            toString(a44, a45, a46, a47) {
FuzzerInjectionPoint(40);
                this === "object";
FuzzerInjectionPoint(41);
                return "object";
FuzzerInjectionPoint(42);
            },

        };
FuzzerInjectionPoint(44);
        v50.d = 7;
FuzzerInjectionPoint(45);
        const t44 = {};
FuzzerInjectionPoint(46);
        t44.c = v42;
FuzzerInjectionPoint(47);
        const v52 = {};
FuzzerInjectionPoint(48);
        v52.d = 7;
FuzzerInjectionPoint(49);
        v52.c = v42;
FuzzerInjectionPoint(50);
        v52.e = v41;
FuzzerInjectionPoint(51);
        const v53 = {};
FuzzerInjectionPoint(52);
        v53.d = 7;
FuzzerInjectionPoint(53);
        v53.c = v42;
FuzzerInjectionPoint(54);
        v53.e = Math;
FuzzerInjectionPoint(55);
        Math[v34 ** v42] = v42;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
~C38;
FuzzerInjectionPoint(59);
let v58;
FuzzerInjectionPoint(60);
try { v58 = Float32Array.apply(447, 41148); } catch (e) {}
FuzzerInjectionPoint(61);
new Uint16Array();
FuzzerInjectionPoint(62);
v37[Math];
FuzzerInjectionPoint(63);
16 * v58;
FuzzerInjectionPoint(64);
v25 != v37;