
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    let v3 = -788.5659481938803;
FuzzerInjectionPoint(4);
    class C4 {

        static {
FuzzerInjectionPoint(6);
            try { ("undefined").matchAll(this); } catch (e) {}
FuzzerInjectionPoint(7);
            /(?:ab)+/dsgi;
FuzzerInjectionPoint(8);
            [v3];
FuzzerInjectionPoint(9);
            const v9 = [this,this,this,this,this];
FuzzerInjectionPoint(10);
            const v10 = [v9,v9];
FuzzerInjectionPoint(11);
            try { v10.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
            v3++;
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
`;
FuzzerInjectionPoint(16);
eval(v0);