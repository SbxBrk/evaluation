
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    static {
FuzzerInjectionPoint(6);
        let v4;
FuzzerInjectionPoint(7);
        try { v4 = ("undefined").matchAll(this); } catch (e) {}
FuzzerInjectionPoint(8);
        v4.valueOf = f0;
FuzzerInjectionPoint(9);
        const v9 = new ArrayBuffer(2660, { maxByteLength: 4096 });
FuzzerInjectionPoint(10);
        new Uint8Array(v9);
FuzzerInjectionPoint(11);
        try { v4.drop(v4); } catch (e) {}
FuzzerInjectionPoint(12);
        let v13;
FuzzerInjectionPoint(13);
        try { v13 = this.asIntN(); } catch (e) {}
FuzzerInjectionPoint(14);
        v13 ?? v13;
FuzzerInjectionPoint(15);
        /(2O[x](?<a>.)\k<a>*)/mvsgiy;
FuzzerInjectionPoint(16);
    }

}