
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array();
FuzzerInjectionPoint(2);
new Float64Array();
FuzzerInjectionPoint(3);
new BigInt64Array();
FuzzerInjectionPoint(4);
[-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(5);
[952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(6);
[9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(7);
0.876497329080581 - 0.876497329080581;
FuzzerInjectionPoint(8);
function f14() {
FuzzerInjectionPoint(9);
    const v15 = [536870912,4];
FuzzerInjectionPoint(10);
    for (let [i19, i20] = (() => {
FuzzerInjectionPoint(11);
            0 >>> 0;
FuzzerInjectionPoint(12);
            return [0, 10];
FuzzerInjectionPoint(13);
        })();

        i20 % i20, i20 !== i20, i19 && i19, i19;

        ) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v28 = v15[7];
FuzzerInjectionPoint(18);
    const v29 = v28 ?? v28;
FuzzerInjectionPoint(19);
    v29 << v29;
FuzzerInjectionPoint(20);
    return f14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f14();
FuzzerInjectionPoint(23);
f14();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(25);
f14();