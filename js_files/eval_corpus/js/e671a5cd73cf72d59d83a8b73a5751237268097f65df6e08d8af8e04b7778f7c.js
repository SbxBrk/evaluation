
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    [-65535];
FuzzerInjectionPoint(3);
    [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(4);
    const v3 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
        return a8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6(v3, 1792893264, v3);
FuzzerInjectionPoint(9);
    const v12 = f6(v3, -1199707794);
FuzzerInjectionPoint(10);
    [-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(11);
    for (let v16 = 0; v16 < 25; v16++) {
FuzzerInjectionPoint(12);
        for (let v17 = 0; v17 < 10; v17++) {
FuzzerInjectionPoint(13);
            const v23 = {

                toString(a19, a20, a21, a22) {
FuzzerInjectionPoint(15);
                },

            };
FuzzerInjectionPoint(17);
            Math[v12 + v17] = v17;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    [1000,-65537,16729,-1073741824,1,-13];
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();