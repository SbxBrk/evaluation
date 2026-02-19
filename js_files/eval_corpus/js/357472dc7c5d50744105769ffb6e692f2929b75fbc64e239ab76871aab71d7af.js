
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [-984974734,9007199254740990,38894,-1256068719,943419048,-47051,15,1588528463,6,-31135];
FuzzerInjectionPoint(4);
const v4 = [-750.2644733542634];
FuzzerInjectionPoint(5);
const v6 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(6);
for (const v9 of v6) {
FuzzerInjectionPoint(7);
    BigInt64Array << 1;
FuzzerInjectionPoint(8);
    const v11 = v2?.constructor;
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = new v11(v11, 1254, v2, v11, v11); } catch (e) {}
FuzzerInjectionPoint(11);
    try { v11(v11, ..."b", v12, ...v4, C1); } catch (e) {}
FuzzerInjectionPoint(12);
    function F14(a16, a17, a18) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}