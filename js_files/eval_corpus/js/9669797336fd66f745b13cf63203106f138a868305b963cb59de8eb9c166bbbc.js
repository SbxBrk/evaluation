
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F2();
FuzzerInjectionPoint(6);
const v7 = new F2();
FuzzerInjectionPoint(7);
const v11 = new Uint8Array(8);
FuzzerInjectionPoint(8);
new Uint8ClampedArray(4);
FuzzerInjectionPoint(9);
function f15() {
FuzzerInjectionPoint(10);
    return { f: "268435439", d: "268435439", 6: 10 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v20 = f15();
FuzzerInjectionPoint(13);
f15();
FuzzerInjectionPoint(14);
[8,-268435456,10000,-976041010];
FuzzerInjectionPoint(15);
const v23 = [1000,1031529584,4294967295,7,-46231,6,-48082];
FuzzerInjectionPoint(16);
let v24 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(17);
const v27 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(18);
const v28 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(19);
function f32(a33, a34, a35, a36) {
FuzzerInjectionPoint(20);
    return a34;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f32(v28, 1792893264, v28);
FuzzerInjectionPoint(23);
const v38 = f32(v28, -1199707794, v27);
FuzzerInjectionPoint(24);
const v39 = f32(v28, 1792893264, v28, v38);
FuzzerInjectionPoint(25);
const v41 = [-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(26);
class C42 {

}
FuzzerInjectionPoint(28);
for (let v45 = 0; v45 < 25; v45++) {
FuzzerInjectionPoint(29);
    for (let v46 = 0; v46 < 25; v46++) {
FuzzerInjectionPoint(30);
        const v52 = {

            toString(a48, a49, a50, a51) {
FuzzerInjectionPoint(32);
            },

        };
FuzzerInjectionPoint(34);
        v52.d = 7;
FuzzerInjectionPoint(35);
        const v56 = {

            [v46](a54, a55) {
FuzzerInjectionPoint(37);
                a54 = v52;
FuzzerInjectionPoint(38);
                return v11;
FuzzerInjectionPoint(39);
            },

        };
FuzzerInjectionPoint(41);
        v56.c = v46;
FuzzerInjectionPoint(42);
        const v57 = {};
FuzzerInjectionPoint(43);
        v57.d = 7;
FuzzerInjectionPoint(44);
        v57.c = F2;
FuzzerInjectionPoint(45);
        v57.e = v45;
FuzzerInjectionPoint(46);
        const v58 = {};
FuzzerInjectionPoint(47);
        v58.d = 7;
FuzzerInjectionPoint(48);
        v58.e = Math;
FuzzerInjectionPoint(49);
        Math[v38 + v46] = v46;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
v41[Math];
FuzzerInjectionPoint(53);
v20.f;
FuzzerInjectionPoint(54);
v24 &= v24;
FuzzerInjectionPoint(55);
const v64 = %WasmStruct();
FuzzerInjectionPoint(56);
Math.trunc();
FuzzerInjectionPoint(57);
f32 = v39;
FuzzerInjectionPoint(58);
Array();
FuzzerInjectionPoint(59);
class C70 {

    static 4294967296 = v20;

    [f15] = -4;

    a;

}
FuzzerInjectionPoint(64);
new C70(v24, -1199707794, v23);
FuzzerInjectionPoint(65);
new C70(v24, v24, v24);
FuzzerInjectionPoint(66);
function f78(a79, a80, a81) {
FuzzerInjectionPoint(67);
    let v82;
FuzzerInjectionPoint(68);
    try { v82 = a79(1172); } catch (e) {}
FuzzerInjectionPoint(69);
    a79 != a81;
FuzzerInjectionPoint(70);
    const v84 = { 10000: BigInt64Array, maxByteLength: 4, a: 58 };
FuzzerInjectionPoint(71);
    let v85;
FuzzerInjectionPoint(72);
    try { v85 = v84.includes(); } catch (e) {}
FuzzerInjectionPoint(73);
    function* f86(a87, a88, a89) {
FuzzerInjectionPoint(74);
        const v90 = v7[13];
FuzzerInjectionPoint(75);
        [v90,v90,v82,a88,v90];
FuzzerInjectionPoint(76);
        yield* v82;
FuzzerInjectionPoint(77);
        return a79;
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    f86(v85, v82, 447);
FuzzerInjectionPoint(80);
    return a80;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
f78(BigInt64Array, 58, 85);