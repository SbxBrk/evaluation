
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 11;
FuzzerInjectionPoint(4);
    this.a = 11;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
v4.c = v4;
FuzzerInjectionPoint(9);
const v5 = [954545.8304809753,1000000.0,2.2250738585072014e-308,-1000000000000.0,1.7976931348623157e+308,0.0,1000000000.0,871.1872218021788,-1.1504838146038706e+308];
FuzzerInjectionPoint(10);
try { v5.reduceRight(v3); } catch (e) {}
FuzzerInjectionPoint(11);
[0.5956049857351665,8.544715207244568,-361.44385850517176,4.0,2.0,-3.0,4.0];
FuzzerInjectionPoint(12);
const v9 = null ?? null;
FuzzerInjectionPoint(13);
v9 ?? v9;
FuzzerInjectionPoint(14);
[1641038821,127,15255,29473,-65535,-1024,536870889];
FuzzerInjectionPoint(15);
const v12 = [-2147483649,2147483647,10,-323,10];
FuzzerInjectionPoint(16);
try { v12.flat(); } catch (e) {}
FuzzerInjectionPoint(17);
[-4294967297,-536870912,-65536,-4294967296,21016,65535];
FuzzerInjectionPoint(18);
const v17 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(19);
const v18 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(20);
function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(21);
    a24--;
FuzzerInjectionPoint(22);
    a24 + a24;
FuzzerInjectionPoint(23);
    return a24;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f22(v18, 1792893264, v18, v17);
FuzzerInjectionPoint(26);
const v30 = f22(v18, -1199707794, v17);
FuzzerInjectionPoint(27);
v30 >>> v30;
FuzzerInjectionPoint(28);
const v32 = f22(v18, 1792893264, v18, v30);
FuzzerInjectionPoint(29);
v32 - v32;
FuzzerInjectionPoint(30);
const v35 = [-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(31);
v35[5];
FuzzerInjectionPoint(32);
class C37 {

}
FuzzerInjectionPoint(34);
for (let v40 = 0; v40 < 25; v40++) {
FuzzerInjectionPoint(35);
    for (let v41 = 0; v41 < 25; v41++) {
FuzzerInjectionPoint(36);
        v41 - v41;
FuzzerInjectionPoint(37);
        const t36 = {};
FuzzerInjectionPoint(38);
        t36.d = v35;
FuzzerInjectionPoint(39);
        const v44 = {};
FuzzerInjectionPoint(40);
        v44.f = v44;
FuzzerInjectionPoint(41);
        v44.h = v44;
FuzzerInjectionPoint(42);
        const v45 = {};
FuzzerInjectionPoint(43);
        v45.d = 7;
FuzzerInjectionPoint(44);
        v45.c = v41;
FuzzerInjectionPoint(45);
        v45.e = v40;
FuzzerInjectionPoint(46);
        const v46 = {};
FuzzerInjectionPoint(47);
        v46.d = 7;
FuzzerInjectionPoint(48);
        v46.c = v41;
FuzzerInjectionPoint(49);
        try { ("p").toString(); } catch (e) {}
FuzzerInjectionPoint(50);
        try { ("p").localeCompare(v5); } catch (e) {}
FuzzerInjectionPoint(51);
        Math[v30 + v41] = v41;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
try { Float32Array.bind(447); } catch (e) {}
FuzzerInjectionPoint(55);
let v53;
FuzzerInjectionPoint(56);
try { v53 = Float32Array.apply(447, 41148); } catch (e) {}
FuzzerInjectionPoint(57);
v53 ?? v53;
FuzzerInjectionPoint(58);
const v56 = 16 * v53;
FuzzerInjectionPoint(59);
v56 >> v56;
FuzzerInjectionPoint(60);
f22 = v32;
FuzzerInjectionPoint(61);
v18 != v35;
FuzzerInjectionPoint(62);
const v61 = new Array();
FuzzerInjectionPoint(63);
v61.length;