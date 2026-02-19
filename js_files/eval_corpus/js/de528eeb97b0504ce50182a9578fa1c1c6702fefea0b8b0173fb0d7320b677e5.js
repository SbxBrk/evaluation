
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = new Uint8ClampedArray(512);
FuzzerInjectionPoint(2);
try { v9(); } catch (e) {}
FuzzerInjectionPoint(3);
function f11() {
FuzzerInjectionPoint(4);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(6);
        v13 >> v13;
FuzzerInjectionPoint(7);
        const v15 = v13 & v13;
FuzzerInjectionPoint(8);
        v15 - v15;
FuzzerInjectionPoint(9);
        const v17 = [v12];
FuzzerInjectionPoint(10);
        v17.c = v17;
FuzzerInjectionPoint(11);
        function f18() {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        class C19 extends f18 {

            #d = f18;

        }
FuzzerInjectionPoint(16);
        try { C19.call(129); } catch (e) {}
FuzzerInjectionPoint(17);
        const v21 = new C19();
FuzzerInjectionPoint(18);
        const v22 = v21?.constructor;
FuzzerInjectionPoint(19);
        const v23 = new v22();
FuzzerInjectionPoint(20);
        const v24 = v23?.constructor;
FuzzerInjectionPoint(21);
        try { new v24(); } catch (e) {}
FuzzerInjectionPoint(22);
        C19 = v22;
FuzzerInjectionPoint(23);
        gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(24);
        const v31 = {};
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f11();
FuzzerInjectionPoint(28);
f11();
FuzzerInjectionPoint(29);
f11();