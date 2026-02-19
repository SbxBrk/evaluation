
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = BigUint64Array[185];
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    `bigint${Math}b${C7}boolean`;
FuzzerInjectionPoint(6);
    let v10 = v6 * v6;
FuzzerInjectionPoint(7);
    const v11 = v10--;
FuzzerInjectionPoint(8);
    v11 % v11;
FuzzerInjectionPoint(9);
    let v13 = 128;
FuzzerInjectionPoint(10);
    const v14 = v13--;
FuzzerInjectionPoint(11);
    const v15 = v13 && v13;
FuzzerInjectionPoint(12);
    let v17 = Float64Array.length;
FuzzerInjectionPoint(13);
    const v18 = v17--;
FuzzerInjectionPoint(14);
    v18 >>> v18;
FuzzerInjectionPoint(15);
    const v20 = new Float64Array();
FuzzerInjectionPoint(16);
    const v22 = new BigInt64Array();
FuzzerInjectionPoint(17);
    v22.slice(v15);
FuzzerInjectionPoint(18);
    const v24 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(19);
    let v25;
FuzzerInjectionPoint(20);
    try { v25 = v24.findLastIndex(v20); } catch (e) {}
FuzzerInjectionPoint(21);
    return 257;
FuzzerInjectionPoint(22);
    const v27 = [v14];
FuzzerInjectionPoint(23);
    for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(24);
        v27["p"] = v28;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    v25 ?? v25;
FuzzerInjectionPoint(27);
    const v31 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(28);
    v31[442140007] = v31;
FuzzerInjectionPoint(29);
    const v32 = [9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(30);
    v32[7] = v32;
FuzzerInjectionPoint(31);
    function f33() {
FuzzerInjectionPoint(32);
        return 3916;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const t33 = f33();
FuzzerInjectionPoint(35);
    t33();
FuzzerInjectionPoint(36);
    const v36 = f33();
FuzzerInjectionPoint(37);
    v36.length = v36;
FuzzerInjectionPoint(38);
    const v37 = (3916).a;
FuzzerInjectionPoint(39);
    v37 ?? v37;
FuzzerInjectionPoint(40);
    const v40 = Uint16Array.name;
FuzzerInjectionPoint(41);
    let v41;
FuzzerInjectionPoint(42);
    try { v41 = v40.substr(); } catch (e) {}
FuzzerInjectionPoint(43);
    function f42(a43) {
FuzzerInjectionPoint(44);
        return a43;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    f42.name;
FuzzerInjectionPoint(47);
    return v41;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f2(f2, 3916, f2);
FuzzerInjectionPoint(50);
f2();
FuzzerInjectionPoint(51);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(52);
f2();